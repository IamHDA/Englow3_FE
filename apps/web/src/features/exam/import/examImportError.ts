export class ExamFolderError extends Error {
  constructor(public issues: string[]) {
    super(issues[0]);
  }
}
