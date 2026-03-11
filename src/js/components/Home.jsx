import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = (props) => {
	return (
		<div className="container-fluid bg-dark">
      <div className="card-group align-items-center">
        <div className="card bg-dark">
          <div className="card-body">
            <img
              src="https://png.pngtree.com/png-vector/20191010/ourlarge/pngtree-clock-icon-isolated-on-background-png-image_1813450.jpg"
              class="card-img-top"
              alt="..."
            ></img>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito6}</h1>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito5}</h1>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito4}</h1>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito3}</h1>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito2}</h1>
          </div>
        </div>
        <div className="card bg-dark">
          <div className="card-body text-center">
            <h1 className="card-title text-white">{props.digito1}</h1>
          </div>
        </div>
      </div>
    </div>
	);
};

export default Home;