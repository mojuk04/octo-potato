import courses from "../data/data";

const Courses = () => {
  return (
    <section className="courses-section">
      <h2>Our Courses</h2>
      <div className="courses-container">
        {courses.map((course) => {
          const { name, img, text, id } = course;
          return (
            <div className="course-container" key={id}>
              <img src={img} alt="" />
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Courses;
