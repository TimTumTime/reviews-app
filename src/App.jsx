import { useState } from "react";
import Reviews from "./data.js";
import Review from "./Review.jsx";

const App = () => {
  const [index, setIndex] = useState(0);
  const [reviews, setReviews] = useState(Reviews);

  const handleNext = () => {
    setIndex((prevIndex) => {
      let newIndex = prevIndex + 1;
      if (newIndex >= reviews.length) {
        newIndex = 0;
      }
      return newIndex;
    });
  };
  const handlePrev = () => {
    setIndex((prevIndex) => {
      let newIndex = prevIndex - 1;
      if (newIndex < 0) {
        newIndex = reviews.length - 1;
      }
      return newIndex;
    });
  };

  const handleRandom = () => {
    let randomIndex = Math.floor(Math.random() * reviews.length);
    if (randomIndex === index) {
      randomIndex = (index + 1) % reviews.length;
    }
    setIndex(randomIndex);
  };

  return (
    <main>
      <Review
        index={index}
        name={reviews[index].name}
        job={reviews[index].job}
        image={reviews[index].image}
        text={reviews[index].text}
        handleNext={handleNext}
        handlePrev={handlePrev}
        handleRandom={handleRandom}
      />
    </main>
  );
};
export default App;
