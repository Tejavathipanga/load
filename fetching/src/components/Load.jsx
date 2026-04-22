import React from 'react'
import { Audio } from 'react-loader-spinner'

export class Example extends React.Component {
    componentWillUnMount(){
     alert("spinner is expired....")
    }
    render(){
  return (
    <Audio
      height={80}
      width={80}
      radius={9}
      color="green"
      ariaLabel="audio-loading"
      wrapperStyle={{}}
      wrapperClass=""
    />
  )
}
}