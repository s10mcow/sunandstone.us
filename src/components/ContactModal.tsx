import InquiryForm from "@/components/InquiryForm";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function ContactModal({
  isOpen,
  handleClose,
  source,
}: {
  isOpen: boolean;
  handleClose: () => void;
  source: string;
}) {
  return (
    <Dialog open={isOpen} onClose={handleClose}>
      <DialogTitle>Contact Us</DialogTitle>
      <DialogContent>
        <DialogContentText>
          To send us a message, please fill out the following form:
        </DialogContentText>
        <InquiryForm source={source} onCancel={handleClose} />
      </DialogContent>
    </Dialog>
  );
}
