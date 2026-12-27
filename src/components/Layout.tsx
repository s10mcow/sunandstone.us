import Header from "@/components/Header";
import { COUNTY_LINKS } from "@/constants/counties";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/constants/social";
import { Box, Typography } from "@mui/material";
import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

const Footer = () => {
  return (
    <Box
      component={"footer"}
      sx={{
        py: 6,
        px: 2,
        mt: 3,
        backgroundColor: (theme) => theme.palette.grey[800],
        color: "white",
      }}
    >
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 4,
            mb: 4,
          }}
        >
          {/* Company Info */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              San and Stone
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>
              A Florida-based global real estate development and capital
              investment firm engaged in acquisitions, development and
              repositioning of land, residential, and commercial properties.
            </Typography>
          </Box>

          {/* Contact Info */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              Contact Information
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📧 hello@sanandstone.us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📞 (904) 325-6275
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📠 (386) 309-2342
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📍 PO Box 1242
              <br />
              Flagler Beach, FL 32136
            </Typography>
            <Typography
              variant="body2"
              component="a"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Sten Muchow on Instagram"
              onClick={() =>
                window.gtag?.("event", "instagram_click", {
                  location: "footer",
                })
              }
              sx={{
                color: "inherit",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Instagram: {INSTAGRAM_HANDLE}
            </Typography>
          </Box>

          {/* Quick Links */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography
                variant="body2"
                component="a"
                href="#benefits-heading"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Why Choose Us
              </Typography>
              <Typography
                variant="body2"
                component="a"
                href="#process-heading"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                How It Works
              </Typography>
              <Typography
                variant="body2"
                component="a"
                href="#testimonials-heading"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Testimonials
              </Typography>
              <Typography
                variant="body2"
                component="a"
                href="#faq-heading"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                FAQ
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box component="nav" aria-label="Where we buy land" sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Where We Buy Land
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
            {COUNTY_LINKS.map(({ href, label }) => (
              <Typography
                key={href}
                variant="body2"
                component="a"
                href={href}
                sx={{ color: "inherit" }}
              >
                {label}
              </Typography>
            ))}
          </Box>
        </Box>

        {/* Bottom Bar */}
        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            pt: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="body2" color="rgba(255,255,255,0.7)">
            © {new Date().getFullYear()} San and Stone. All rights reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Typography
              variant="body2"
              component="a"
              href="/privacy"
              sx={{
                color: "rgba(255,255,255,0.7)",
                textDecoration: "none",
                "&:hover": { color: "white" },
              }}
            >
              Privacy Policy
            </Typography>
            <Typography
              variant="body2"
              component="a"
              href="tel:+19043256275"
              sx={{
                color: "rgba(255,255,255,0.7)",
                textDecoration: "none",
                "&:hover": { color: "white" },
              }}
            >
              Call Us: (904) 325-6275
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gridTemplateRows: "1fr auto",
          paddingTop: "64px", // Account for fixed header
        }}
      >
        <Box component="main" role="main">
          {children}
        </Box>
        <Footer />
      </Box>
    </>
  );
};

export default Layout;
