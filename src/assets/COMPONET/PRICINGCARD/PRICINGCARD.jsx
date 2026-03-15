import { ThumbsUp } from 'lucide-react';
import React from 'react';

const PRICINGCARD = ({pricing}) => {
    
    return (
        <div className='mt-4'>
          <p className='flex'><ThumbsUp className='mr-2 text-emerald-800'></ThumbsUp> {pricing}</p>
        </div>
    );
};

export default PRICINGCARD;