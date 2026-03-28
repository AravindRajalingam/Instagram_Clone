import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    <>
      <div>
        <div><Stories/></div>
        <Posts/>
      </div>
    </>
  )
}

export default Feed