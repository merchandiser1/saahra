import { listPublicDesigners } from "../../controller/designerController";



export async function GET() {
  return listPublicDesigners();
}