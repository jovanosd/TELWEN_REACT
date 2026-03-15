import { List } from 'lucide-react';
import { use } from 'react';
import LIST from '../LIST/List';


const Carde = ({appdata}) => {
     const paricedata= use(appdata)
      // console.log(paricedata);
     
    return (
        <div className='ml-10'>
          <h2 className='text-5xl'> GET OUR MEMBER</h2>
          <div className=' grid md:grid-cols-2 lg:grid-cols-3 gap-4 my-3'>
            {
                paricedata.map (card=><LIST key={card.id} lst={card} ></LIST>)
            }
          </div>
        </div>
    );
};

export default Carde;