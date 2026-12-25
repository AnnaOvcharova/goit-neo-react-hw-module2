import css from "./Feedback.module.css";

const Feedback = ({ feedback, totalFeedback, positiveFeedback }) => {
  return (
    <div className={css.container}>
      <p className={css.item}>Good: {feedback.good}</p>
      <p className={css.item}>Neutral: {feedback.neutral}</p>
      <p className={css.item}>Bad: {feedback.bad}</p>
      <p className={css.item}>Total: {totalFeedback}</p>
      <p className={css.item}>Positive: {positiveFeedback}%</p>
    </div>
  );
};

export default Feedback;
