 
const CommentsID = async ({params}) => {
  const paramss=await params
  const {id,ids}=paramss
  console.log(ids);
  return (
    <div>comments1 {id} {ids}</div>
  )
}

export default CommentsID