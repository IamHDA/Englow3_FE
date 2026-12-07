import type { LearningSkill } from "@englow3/api";
import type { AppTranslations } from "@/shared/constants/translations";

export const FULL_NAME_MAX_LENGTH = 60;
export const DISPLAY_NAME_MAX_LENGTH = 60;

export function skillLabel(skill: LearningSkill, t: AppTranslations): string {
  switch (skill) {
    case "LISTENING":
      return t.account.skillListening;
    case "READING":
      return t.account.skillReading;
    case "WRITING":
      return t.account.skillWriting;
    case "SPEAKING":
      return t.account.skillSpeaking;
    case "GRAMMAR":
      return t.account.skillGrammar;
    case "VOCABULARY":
      return t.account.skillVocabulary;
    case "PRONUNCIATION":
      return t.account.skillPronunciation;
  }
}
