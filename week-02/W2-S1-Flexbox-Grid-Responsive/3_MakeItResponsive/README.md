# Exercise 3: Make it responsive

20 minutes · individual or pairs

## User story

As a user on my phone, I want pages that fit my screen so I don't have to pinch and zoom.

## Brief

Convert your Exercise 2 dashboard to mobile first: one column on phones, the sidebar layout from 768px, and a wider layout from 1200px.

Test it in DevTools device mode and on your own phone.

## Acceptance criteria

- Single-column layout below 768px using named areas
- Sidebar layout from 768px using a min-width media query
- Content width capped on very wide screens
- No horizontal scrolling at 375px wide
- Checked in device mode and on a real phone

## Suggested steps

1. Copy your Exercise 2 files into 3_MakeItResponsive
2. Rewrite the base styles for one column
3. Add a min-width: 768px query for the sidebar layout
4. Add a max-width to the page container
5. Test at 375px, 768px and 1440px, then commit

## Starting point

Copy `index.html` and your finished `css/style.css` from `2_DashboardGrid` into this folder, then make them mobile first.
