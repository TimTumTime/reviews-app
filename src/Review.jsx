import React from "react";
import { FaQuoteRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Review = ({
  name,
  job,
  image,
  text,
  handlePrev,
  handleNext,
  handleRandom,
}) => {
  return (
    <section>
      <div className="review">
        <div className="img-container">
          <img src={image} alt={name} className="person-img" />
          <span className="quote-icon">
            <FaQuoteRight />
          </span>
        </div>
        <h4 className="author">{name}</h4>
        <p className="job">{job}</p>
        <p className="info">{text}</p>
        <div className="button-container">
          <FaChevronLeft onClick={handlePrev} />
          <FaChevronRight onClick={handleNext} />
        </div>
        <button className="btn" onClick={handleRandom}>
          surprise me
        </button>
      </div>
    </section>
  );
};

export default Review;
