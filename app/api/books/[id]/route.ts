import books from "../../db";

export async function PUT(request: Request, context: { params: { id: string } }) {
  const id = +context.params.id; //+ is an Unary operator that convert the value into numeric value
  const book = await request.json();

  const index = books.findIndex((b) => b.id === id);
  books[index] = book;
  return Response.json(books);
}

export async function DELETE(request: Request, context: {
  params: {
    id: string
  }
}) {
  const id = +context.params.id;
  const index = books.findIndex((b) => b.id === id);
  books.splice(index, 1);
  return Response.json(books);
}