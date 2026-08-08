import {jobs} from "./components/cardprops"
import Container from "./components/card";
const App = () => {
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
