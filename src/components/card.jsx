import { CiBookmark } from "react-icons/ci";
export default function Container(props) {
  return (
    <div className='card'>
      <div className='card-content'>
        <img src={props.logo}></img>
        <button>
          Save <CiBookmark size={12} />
        </button>
      </div>
      <div className='card-center'>
        <h3>
          {props.company} <span>{props.timeline} </span>
        </h3>
        <h2>{props.post}</h2>
        <div className='below-center'>
          <h4>{props.tag1} </h4>
          <h4>{props.tag2}</h4>
        </div>
      </div>
      <div className='bottom'>
        <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
        <button>Apply</button>
      </div>
    </div>
  );
}
