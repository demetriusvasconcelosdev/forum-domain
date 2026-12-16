export class Question {
  answers = [];
  accepted = null;
  constructor(author, title, content) {
    if (!author || !title?.trim() || !content?.trim())
      throw Error("Invalid question");
    Object.assign(this, { author, title, content, id: crypto.randomUUID() });
  }
  reply(author, content) {
    if (!author || !content?.trim()) throw Error("Invalid reply");
    const answer = { id: crypto.randomUUID(), author, content };
    this.answers.push(answer);
    return answer;
  }
  accept(user, id) {
    if (user !== this.author || !this.answers.some((x) => x.id === id))
      throw Error("Not allowed");
    this.accepted = id;
  }
}
