/**
 * Tests cho Bài 15.2: Behavioral Patterns
 */

const {
  EventEmitter,
  PaymentProcessor,
  CreditCardStrategy,
  PayPalStrategy,
  CommandManager,
  AddCommand,
  SetCommand
} = require('../src/bai15_2_behavioral_patterns');

describe('Bài 15.2: Behavioral Patterns', () => {
  describe('Observer: EventEmitter', () => {
    it('Nên gọi callbacks khi emit event', () => {
      const emitter = new EventEmitter();
      const data = [];
      emitter.on('test', (val) => { data.push(val); });
      emitter.emit('test', 'hello');
      expect(data).toEqual(['hello']);
    });

    it('Nên unsubscribe khi gọi hàm trả về', () => {
      const emitter = new EventEmitter();
      let called = 0;
      const off = emitter.on('evt', () => { called++; });
      emitter.emit('evt');
      off();
      emitter.emit('evt');
      expect(called).toBe(1);
    });
  });

  describe('Strategy: PaymentProcessor', () => {
    it('Nên process payment theo strategy', () => {
      const processor = new PaymentProcessor(new CreditCardStrategy());
      expect(processor.process(100)).toContain('Credit Card');
    });

    it('Nên switch strategy', () => {
      const processor = new PaymentProcessor(new CreditCardStrategy());
      processor.setStrategy(new PayPalStrategy());
      expect(processor.process(50)).toContain('PayPal');
    });
  });

  describe('Command: CommandManager', () => {
    it('Nên execute add command', () => {
      const mgr = new CommandManager();
      const state = { value: 10 };
      mgr.execute(new AddCommand(state, 5));
      expect(state.value).toBe(15);
    });

    it('Nên undo/redo commands', () => {
      const mgr = new CommandManager();
      const state = { value: 0 };
      mgr.execute(new SetCommand(state, 10));
      mgr.execute(new AddCommand(state, 5));
      expect(state.value).toBe(15);
      mgr.undo();
      expect(state.value).toBe(10);
      mgr.redo();
      expect(state.value).toBe(15);
    });
  });
});
