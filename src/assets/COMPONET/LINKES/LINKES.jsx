import React from 'react';

const LINKES = ({nav}) => {
    return (
        <li className='lg:mr-10 px-4 hover:bg-amber-400 border-dashed'>
        
                <a href={nav.path}>{nav.name}</a>
        
        </li>
    );
};

export default LINKES;