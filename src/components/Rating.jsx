import { useState } from "react";
import styles from "../styles/Rating.module.css";

const Rating = () => {
  const [ratingValue, setRatingValue] = useState(0);
  const ratingList = [
    "https://www.clipartmax.com/png/small/67-676995_5-star-rating-png.png",
    "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png",
    "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png",
    "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png",
  ];
  const currentImage = ratingList[ratingValue];
  return (
    <div className={styles.rating}>
        {currentImage && (
        <img className={styles.ratingImg}
          src={currentImage}
          alt={`Рейтинг: ${ratingValue + 1}`}
        />
      )}
      <div className={styles.buttons}>
      <button className={styles.ratingButton} style={{backgroundColor: '#f44336'}} onClick={() => setRatingValue(3)}>Плохо</button>
      <button className={styles.ratingButton} style={{backgroundColor: '#2196F3'}} onClick={() => setRatingValue(2)}>Приемлемо</button>
      <button className={styles.ratingButton} style={{backgroundColor: '#FFC107'}} onClick={() => setRatingValue(1)}>Хорошо</button>
      <button className={styles.ratingButton} style={{backgroundColor: '#4CAF50'}} onClick={() => setRatingValue(0)}>Отлично</button>
      </div>
    </div>
  );
};

export default Rating;
