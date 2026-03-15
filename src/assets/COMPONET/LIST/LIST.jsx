import React from 'react';
import PRICINGCARD from '../PRICINGCARD/PRICINGCARD';

const LIST = ({lst}) => {
    const{name,price,description, features }=lst
    return (
        <div className='border bg-amber-200 rounded-2xl p-4 flex-1'>
            <div>
                <h2 className='text-7xl'>{name}</h2>
                <h4 className='text-3xl'>{price}</h4>
            </div>
              <div>
                <p className='bg-amber-400 p-4 rounded-2xl mt-8'>{description}</p>
                {
                    features.map(card=><PRICINGCARD pricing={card}></PRICINGCARD>)
                }

                </div>  
            <div className="mt-6">
      <button className="btn btn-primary btn-block">Subscribe</button>
    </div>
        </div>
    );
};

export default LIST;