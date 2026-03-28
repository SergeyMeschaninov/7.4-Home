let page;

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  
  beforeEach(async () => {
      page = await browser.newPage();
      await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    const expected = 'GitHub · Change is constant. GitHub keeps you ahead. · GitHub'
    
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    
    expect(title2).toEqual(expected);
  }, 60000);

  test("The first link attribute", async () => {
    const expected = "#start-of-content"
    
    const actual = await page.$eval("a", link => link.getAttribute('href') );
    
    expect(actual).toEqual(expected);
  }, 60000);

  test("The page contains Sign in button", async () => {
    const expected = "Sign up for free";
    
    const btnSelector = "div[class='col-md-8 col-lg-10 col-xl-12 text-center mx-auto tmp-my-5 tmp-my-sm-0'] a[class='btn-mktg btn-large-mktg btn-muted-mktg']";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    
    expect(actual).toContain(expected)
  }, 60000);
});

describe("GitHub other pages test", () => {
  beforeEach(async () => {
    page = await browser.newPage();
  });

  test("The h1 header content", async () => {
    await page.goto("https://github.com/features");
    const expected = "GitHub Features · GitHub";
    
    const headerSelector = "body"
    await page.waitForSelector(headerSelector, {
      visible: true,
    });
    const actual = await page.title();
    
    expect(actual).toContain(expected);
  }, 60000);

  test("Text on the GitHub education page", async () => {
    await page.goto("https://github.com/education");
    const expected = "GitHub Education";

    const headerSelector = "body";
    await page.waitForSelector(headerSelector, {
      visible: true,
    });
    const actual = await page.title();

    expect(actual).toContain(expected);
  }, 60000);

  test("Checking the title on a Copilot page", async () => {
    await page.goto("https://github.com/features/copilot");
    const expected = "GitHub Copilot · Your AI pair programmer · GitHub";

    const headerSelector = "body";
    await page.waitForSelector(headerSelector, {
      visible: true,
    });
    const actual = await page.title();

    expect(actual).toContain(expected);
  }, 60000);
});
