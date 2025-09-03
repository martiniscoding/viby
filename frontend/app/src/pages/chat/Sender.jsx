import React from 'react'

function Sender({mess}) {
  return (
    <div className='fixed right-20 flex flex-col'>
            {mess.message}
    </div>
  )
}

export default Sender