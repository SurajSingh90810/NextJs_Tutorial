 
const Comments = async ({params}) => {
  const {id}=await params
  return (
    <div>comments1 {id}</div>
  )
}

export default Comments