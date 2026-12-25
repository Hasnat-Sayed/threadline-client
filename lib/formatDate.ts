// Server ar browser-er default date format alada hote pare (15/12/2026 vs 12/15/2026),
// tokhon React hydration error dey. Tai locale ar timezone fix kore dilam.
const formatter = new Intl.DateTimeFormat("en-GB", {
    day : "numeric",
    month : "short",
    year : "numeric",
    timeZone : "Asia/Dhaka"
})

export const formatDate = (date : string) => formatter.format(new Date(date))
