/**
 * Bài 15.2: Behavioral Patterns
 */

/**
 * Observer: EventEmitter
 */
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
    return () => {
      this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
    };
  }

  emit(eventName, data) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(cb => cb(data));
    }
  }

  off(eventName, callback) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
    }
  }
}

/**
 * Strategy: PaymentStrategy
 */
class CreditCardStrategy {
  pay(amount) {
    return `Paid ${amount} with Credit Card`;
  }
}

class PayPalStrategy {
  pay(amount) {
    return `Paid ${amount} with PayPal`;
  }
}

class BankTransferStrategy {
  pay(amount) {
    return `Paid ${amount} by Bank Transfer`;
  }
}

class PaymentProcessor {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  process(amount) {
    return this.strategy.pay(amount);
  }
}

/**
 * Command: CommandManager with undo/redo
 */
class Command {
  execute() {}
  undo() {}
}

class AddCommand extends Command {
  constructor(state, value) {
    super();
    this.state = state;
    this.value = value;
    this.previousValue = null;
  }

  execute() {
    this.previousValue = this.state.value;
    this.state.value += this.value;
  }

  undo() {
    this.state.value = this.previousValue;
  }
}

class SetCommand extends Command {
  constructor(state, value) {
    super();
    this.state = state;
    this.value = value;
    this.previousValue = null;
  }

  execute() {
    this.previousValue = this.state.value;
    this.state.value = this.value;
  }

  undo() {
    this.state.value = this.previousValue;
  }
}

class CommandManager {
  constructor() {
    this.history = [];
    this.undoStack = [];
  }

  execute(command) {
    command.execute();
    this.history.push(command);
    this.undoStack = [];
  }

  undo() {
    if (this.history.length === 0) return;
    const cmd = this.history.pop();
    cmd.undo();
    this.undoStack.push(cmd);
  }

  redo() {
    if (this.undoStack.length === 0) return;
    const cmd = this.undoStack.pop();
    cmd.execute();
    this.history.push(cmd);
  }
}

module.exports = {
  EventEmitter,
  CreditCardStrategy,
  PayPalStrategy,
  BankTransferStrategy,
  PaymentProcessor,
  AddCommand,
  SetCommand,
  CommandManager
};
