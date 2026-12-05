import { updateDesigner, deleteDesigner } from "../../../../controller/designerController";


export async function PATCH(req, { params }) {
  const { id } = await params;
  return updateDesigner(req, id);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  return deleteDesigner(id);
}