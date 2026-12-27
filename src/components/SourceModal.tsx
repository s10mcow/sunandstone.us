import InquiryForm from "@/components/InquiryForm";
import { Close } from "@mui/icons-material";
import {
  Box,
  Dialog,
  DialogContent,
  DialogContentText,
  IconButton,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useEffect, useState } from "react";

const HEADINGS: Record<string, string> = {
  qr: "Thanks for scanning our QR code!",
  email: "Thanks for clicking through from our email!",
};

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: theme.spacing(2),
    overflow: "hidden",
  },
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: "white",
  padding: theme.spacing(3),
  textAlign: "center",
  position: "relative",
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: "white",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
}));

/** Opens the form for visitors who arrive from a letter (?source=qr) or an email (?source=email). */
export default function SourceModal() {
  const [source, setSource] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("source");
    if (param && Object.hasOwn(HEADINGS, param)) {
      setSource(param);
      setIsOpen(true);
      window.gtag?.("event", "modal_open", { source: param });
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Remove the query parameter from URL without page reload
    const url = new URL(window.location.href);
    url.searchParams.delete("source");
    window.history.replaceState({}, "", url.toString());
  };

  return (
    <StyledDialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <HeaderBox>
        <CloseButton aria-label="close" onClick={handleClose} size="small">
          <Close />
        </CloseButton>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
          {HEADINGS[source]}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.95 }}>
          Let's connect and get started on your free offer.
        </Typography>
      </HeaderBox>
      <DialogContent>
        <DialogContentText sx={{ mt: 2 }}>
          To send us a message, please fill out the following form:
        </DialogContentText>
        <InquiryForm source={source} onCancel={handleClose} />
      </DialogContent>
    </StyledDialog>
  );
}
