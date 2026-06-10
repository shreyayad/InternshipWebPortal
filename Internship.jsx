import React, { useState } from "react";

const Internships = () => {
  const [showAll, setShowAll] = useState(false);

  // All your internship data (you can add more)
  const internships = [
    {
      title: "Web Development Internship",
      image: "/assets/web-CRoh2hxE.png",
      duration: "4 Weeks",
    },
    {
      title: "Python Internship",
      image: "/assets/python.png",
      duration: "6 Weeks",
    },
    {
      title: "Cloud Computing Internship",
      image: "/assets/cloud.png",
      duration: "4 Weeks",
    },
    {
      title: "AI Internship",
      image: "/assets/ai.png",
      duration: "6 Weeks",
    },
    {
      title: "Business Development",
      image: "/assets/bd.png",
      duration: "4 Weeks",
    },
    {
      title: "Power BI Internship",
      image: "/assets/powerbi.png",
      duration: "4 Weeks",
    },
  ];

  const visibleInternships = showAll ? internships : internships.slice(0, 3);

  return (
    <div id="internships" className="internships-section">
      <h2 className="section-title">Pick An Internship To Get Started</h2>

      <div className="internship-cards">
        {visibleInternships.map((internship, index) => (
          <div className="card" key={index}>
            <div className="card-image-wrapper">
              <img
                alt={internship.title}
                className="card-image"
                src={internship.image}
              />
              <span className="badge">{internship.duration}</span>
            </div>
            <div className="card-title">{internship.title}</div>
          </div>
        ))}
      </div>

      {/* Show More / Show Less Button */}
      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <button onClick={() => setShowAll(!showAll)} className="show-more-btn">
          {showAll ? "Show Less" : "Show More"}
        </button>
      </div>
    </div>
  );
};

export default Internships;
