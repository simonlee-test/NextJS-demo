

/*
Meaning to say that, the first variable is the extracted variable that we can compute on, while the second variables specify the types of the properties that we extract from props which is the superset of the first variable
*/


const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <h1>Showing details for user #{id}</h1>
  )
}

export default UserDetails