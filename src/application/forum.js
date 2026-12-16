import { Question } from "../domain/question.js";
export function forum(repository) {
  return {
    ask(author, title, content) {
      const q = new Question(author, title, content);
      repository.set(q.id, q);
      return q;
    },
    reply(id, author, text) {
      const q = repository.get(id);
      if (!q) throw Error("Question not found");
      const answer = q.reply(author, text);
      repository.set(id, q);
      return answer;
    },
    accept(id, user, answer) {
      const q = repository.get(id);
      if (!q) throw Error("Question not found");
      q.accept(user, answer);
      repository.set(id, q);
    },
  };
}
