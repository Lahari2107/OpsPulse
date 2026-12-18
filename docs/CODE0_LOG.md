# Code0 Development Log

## Task 1: Review the overdue SLA logic

- **Cycle / date:** Cycle 16 — December 18, 2026
- **What I asked Code0:** Review the `isOverdue` function for bugs, edge cases, and possible improvements.
- **How it helped:** Identified potential issues involving missing incident data, invalid dates, invalid statuses, unknown severity values, and future creation dates. It also highlighted the distinction between measuring the SLA from incident creation versus the latest status transition.
- **What I verified myself:** Reviewed the suggestions and checked which changes were appropriate for the project's requirements. Updated the function to handle missing incidents, invalid statuses, missing SLA limits, invalid dates, and future dates safely. Tested the overdue badge using seeded incidents and confirmed that resolving an overdue incident removes the badge.
- **What I changed or rejected:** Kept the guide's creation-time-based SLA calculation. Retained safe handling for unknown severity values rather than treating them as overdue. Did not change the SLA calculation to use status-transition timestamps.
- **Outcome:** Improved the reliability of the overdue-checking function and successfully integrated it into the incident list and detail panel.