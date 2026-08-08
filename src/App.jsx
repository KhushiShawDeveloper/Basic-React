import Container from "./components/card";
const App = () => {
  const jobs = [
    {
      brandlogo:
        "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Google",
      datePosted: "2 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$32/hr",
      location: "Bangalore, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Microsoft",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Hyderabad, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Amazon",
      datePosted: "1 day ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$40/hr",
      location: "Chennai, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "IBM",
      datePosted: "3 days ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$25/hr",
      location: "Pune, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Adobe",
      datePosted: "4 days ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$30/hr",
      location: "Noida, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Meta",
      datePosted: "6 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$45/hr",
      location: "Mumbai, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Netflix",
      datePosted: "2 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$48/hr",
      location: "Bangalore, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Spotify",
      datePosted: "7 days ago",
      post: "Product Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$28/hr",
      location: "Delhi, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Salesforce",
      datePosted: "3 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$38/hr",
      location: "Hyderabad, India",
    },
    {
      brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      name: "Infosys",
      datePosted: "5 days ago",
      post: "Java Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$22/hr",
      location: "Pune, India",
    },
  ];

  return (
    <div className='main-container'>
      {jobs.map(function (e, idx) {
        return (
          <Container
            key={idx}
            company={e.name}
            timeline={e.datePosted}
            post={e.post}
            tag1={e.tag1}
            tag2={e.tag2}
            pay={e.pay}
            location={e.location}
            logo={e.brandlogo}
          />
        );
      })}
    </div>
  );
};

export default App;
