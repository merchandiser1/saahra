import { listAdminDesigners, createDesigner } from "../../../controller/designerController";


export async function GET() {
  return listAdminDesigners();
}

export async function POST(req) {
  return createDesigner(req);
}