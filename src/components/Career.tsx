import "./styles/Career.css";

const Career = () => {
return ( <div className="career-section section-container"> <div className="career-container"> <h2>
My journey <span>&</span> <br /> experience </h2> <div className="career-info"> <div className="career-timeline"> <div className="career-dot"></div> </div> <div className="career-info-box"> <div className="career-info-in"> <div className="career-role"> <h4>B.Tech Student</h4> <h5>IIIT Allahabad</h5> </div> <h3>2022</h3> </div> <p>
Started B.Tech in Electronics and Communication Engineering while
building strong foundations in Data Structures, Algorithms, and
full-stack development. </p> </div> <div className="career-info-box"> <div className="career-info-in"> <div className="career-role"> <h4>AI Car Marketplace</h4> <h5>Personal Project</h5> </div> <h3>2024</h3> </div> <p>
Developed an AI-powered car marketplace using React, Next.js,
Prisma, Supabase and Gemini AI with authentication, optimized
database queries, and scalable backend architecture. </p> </div> <div className="career-info-box"> <div className="career-info-in"> <div className="career-role"> <h4>AI Career Coach</h4> <h5>Personal Project</h5> </div> <h3>NOW</h3> </div> <p>
Built an AI-driven career platform with resume builder, mock
interview system, and job preparation analytics using Next.js,
Clerk authentication, and modern backend technologies. </p> </div> </div> </div> </div>
);
};

export default Career;
