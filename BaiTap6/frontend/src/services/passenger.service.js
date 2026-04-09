import { api } from './api'

export const passengerService = {
  // Mua vé
  async purchaseTicket(ticketData) {
    return api.post('/passenger/tickets/buy', ticketData)
  },

  // Lấy danh sách vé của user
  async getMyTickets() {
    return api.get('/passenger/tickets')
  },

  // Nạp tiền ví
  async topUpWallet(amount) {
    return api.post('/passenger/wallet/topup', { amount })
  },

  // Lịch sử giao dịch
  async getTransactionHistory(params = {}) {
    return api.get('/passenger/transactions', { params })
  },

  // Kiểm tra số dư ví
  async getWalletBalance() {
    return api.get('/passenger/wallet/balance')
  },

  // Validate QR ticket (self-scan)
  async selfValidateTicket(ticketCode) {
    return api.post('/passenger/tickets/self-validate', { ticketCode })
  }
}

export default passengerService

