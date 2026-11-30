import React from 'react'
import {Link,useParams} from 'react-router-dom'

const AboutDetail = () => {
  const {id} = useParams()
  const num = Number(id)
  if (num<1 || num>3){
    return(
      <section>
        <h2>없는 소개 입니다.</h2>
        <Link to ='/about'>소개로 돌아가기</Link>
      </section>
    )
  }
  return (
    <section>
      <h2>{id}번의 AboutDetail 페이지</h2>
      <Link to='/about'>소개로 돌아가기</Link>
    </section>
  )
}


export default AboutDetail
