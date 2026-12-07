/** Brand assets in /public/brand. Intrinsic sizes are needed by next/image. */
export const BRAND = {
  name: "HireXpace",
  logo: {
    /** Light wordmark on a navy background: use on navy surfaces. */
    dark: { src: "/brand/hirexpace-logo-dark.png", width: 1070, height: 245 },
    /** Dark wordmark on white: use on light surfaces. */
    light: { src: "/brand/hirexpace-logo-light.png", width: 1568, height: 490 },
  },
} as const;

/** Demo exchange rates for comparing salaries in one currency (LKR). Not live rates. */
export const LKR_PER_UNIT = { LKR: 1, USD: 300, SGD: 225 } as const;

/** Job cards per results page, on every job list. */
export const JOBS_PER_PAGE = 9;

/** id of the job results section. The hero search scrolls to it. */
export const JOB_RESULTS_ID = "job-results";
