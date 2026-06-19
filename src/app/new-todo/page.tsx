import { Input } from "@base-ui/react/input";
import {
  StickNoteTitle,
  StickyNote,
  StickyNoteContent,
  StickyNoteFooter,
  StickyNoteHeader,
} from "@/components/custom/stickynote";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StickyNoteCreateForm } from "./_components/form";

export default async function page() {
  return (
    <div className="mx-auto p-4">
      <div className="md:w-xl">
        <StickyNoteCreateForm>
          <StickyNote>
            <StickyNoteHeader>
              <StickNoteTitle>
                <Label htmlFor="title">
                  Title:
                  <Input name="title" id="title" className="bg-yellow-300" />
                </Label>
              </StickNoteTitle>
            </StickyNoteHeader>
            <StickyNoteContent>
              <Label htmlFor="details">
                Details
                <Textarea
                  name="details"
                  id="details"
                  className="bg-yellow-300"
                />
              </Label>
            </StickyNoteContent>
            <StickyNoteFooter>
              <Button type="submit" variant="outline" name="details">
                Create
              </Button>
            </StickyNoteFooter>
          </StickyNote>
        </StickyNoteCreateForm>
      </div>
    </div>
  );
}
