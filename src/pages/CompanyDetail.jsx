import React from 'react'
import {Link,useParams} from 'react-router-dom'
const CompanyDetail = () => {
    const {id} = useParams()
  return (
    <section>
      <h2>{id}번 회사 상세</h2>
      <Link to='/company'>회사로 돌아가기</Link>
    </section>
  )
}

export default CompanyDetail