import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about__container">
        <img
          className="about__image"
          src="https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/about.jpg"
          alt="Author"
        />

        <div className="about__content">
          <h2 className="about__title">About the Author</h2>

          <p className="about__text">
            This project was created as part of the TripleTen Software
            Engineering bootcamp. The goal of the project is to build a news
            explorer application that allows users to search for articles and
            save them for later reading.
          </p>

          <p className="about__text">
            The application uses a public news API and demonstrates React,
            routing, component structure, and responsive design principles.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
