// TODO: Update the wedding date (year, month [1-12], day) and local time if needed
const WEDDING_DATE = new Date(2027, 2 - 1, 26);
const WEBSITE_LINK = "https://www.theknot.com/andrewandbrittanyhulbert";
const RSVP_LINK = "https://www.theknot.com/us/brittany-ringelstetter-and-andrew-hulbert-2027-02-26/rsvp";
(function () {
  const el = document.getElementById("countdown");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((WEDDING_DATE - today) / 86400000);

  if (days > 1) el.textContent = days + " days to go!";
  else if (days === 1) el.textContent = "1 day to go!";
  else if (days === 0) el.textContent = "Today's the day!";
  else el.textContent = "Thank you for celebrating with us!";

  const websiteLinkEl = document.getElementById("website_link");
  websiteLinkEl.href = WEBSITE_LINK;

  const rsvpLinkEl = document.getElementById("rsvp_link");
  rsvpLinkEl.href = RSVP_LINK;
})();
