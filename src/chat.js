export class Chat {
  #inboxes = new Map()

  constructor({ delay }) {
    this.delay = delay
  }

  // keeps the message also if the receiver is offline
  async send(sender, receiver, text) {
    await new Promise(resolve => setTimeout(resolve, this.delay))
    const inbox = this.#inboxes.get(receiver.name) ?? []
    this.#inboxes.set(receiver.name, [...inbox, text])
  }

  async inbox(receiver) {
    return this.#inboxes.get(receiver.name) ?? []
  }
}
