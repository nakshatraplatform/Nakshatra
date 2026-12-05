import { Plus } from "lucide-react";
import { landingFaqs } from "@/content/landing";
import styles from "./FamilyQuestions.module.css";

export function FamilyQuestions() {
  return (
    <div className={styles.list}>
      {landingFaqs.map(({ question, answer }, index) => (
        <details className={styles.item} name="landing-faq" key={question}>
          <summary className={styles.question}>
            <span aria-hidden="true" className={styles.number} data-number={String(index + 1).padStart(2, "0")} />
            <span>{question}</span>
            <Plus aria-hidden="true" className={styles.plus} />
          </summary>
          <div className={styles.answer}><p>{answer}</p></div>
        </details>
      ))}
    </div>
  );
}
