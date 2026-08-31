
async function FilePath({params}) {
    const {filepath}=await params
  return (
    <div>FilePath /{filepath?.join("/")}</div>
  )
}

export default FilePath