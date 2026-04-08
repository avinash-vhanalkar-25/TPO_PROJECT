import selenium
import pandas as pd
import time
import warnings
warnings.filterwarnings('ignore')
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC 
from logger_config import setup_logger
from selenium.webdriver.chrome.options import Options


logger = setup_logger(__name__)
class Naukri:
    def __init__(self):
        # logger.info("Browser Initializing")
        # self.driver = webdriver.Chrome()
        # self.wait = WebDriverWait(self.driver, 30)

        logger.info("Browser Initializing")
        chrome_options = Options()
        chrome_options.add_argument("--headless=new")
        chrome_options.add_argument("--window-size=1920,1080")
        user_agent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36"
        chrome_options.add_argument(f"user-agent={user_agent}")
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")
        self.driver = webdriver.Chrome(options=chrome_options)
        self.wait = WebDriverWait(self.driver, 30)


    def open_site(self):
        logger.info("Opening Naukri Website")
        self.driver.get('https://www.naukri.com')


    def job(self, role, experience, location):
        logger.info(f"Searching job role={role}, experience={experience}, location={location}")
        role_box = self.driver.find_element(By.CLASS_NAME, "suggestor-input")
        role_box.send_keys(role)

        exp_dropdown = self.wait.until(
            EC.element_to_be_clickable(
                (By.XPATH, "//div[contains(@class,'qsbExperience')]//input")
            )
        )
        exp_dropdown.click()

        self.wait.until(
            EC.element_to_be_clickable(
                (By.XPATH, f"//span[text()='{experience}']")
            )
        ).click()

        location_box = self.driver.find_element(
            By.XPATH, '//input[@placeholder="Enter location"]'
        )
        location_box.send_keys(location)

        search = self.driver.find_element(By.CLASS_NAME, "qsbSubmit")
        search.click()

        time.sleep(3)
        logger.info("Search submitted")

    def select_freshness(self, option_text):
        logger.info(f"Selecting freshness filter: {option_text}")
        freshness_btn = self.wait.until(
            EC.element_to_be_clickable(
                (By.XPATH, "//span[text()='Freshness']/ancestor::div[contains(@class,'filter')]//button")
            )
        )
        self.driver.execute_script("arguments[0].click();", freshness_btn)

        try:
            option = self.wait.until(
                EC.element_to_be_clickable(
                    (By.XPATH, f"//ul[@data-filter-id='freshness']//span[text()='{option_text}']")
                )
            )
            self.driver.execute_script("arguments[0].click();", option)
            logger.info("Freshness filter applied")
            time.sleep(3)

        except:
            logger.error(f"Failed to apply freshness filter: {option_text}", exc_info=True)
            raise Exception("Use Filter\nLast 1 day\nLast 3 days\nLast 7 days\nLast 15 days\nLast 30 days")


    def job_scrap(self):

        logger.info("Starting job scraping")
        job_title = []
        job_location = []
        company_name = []
        experience_required = []
        urls = []

        self.wait.until(
            EC.presence_of_all_elements_located(
                (By.CLASS_NAME, "srp-jobtuple-wrapper")
            )
        )
        get_job = self.driver.find_elements(By.CLASS_NAME, "srp-jobtuple-wrapper")
        for item in get_job:
            title = item.find_element(By.CLASS_NAME, "title").text
            location = item.find_element(By.CLASS_NAME, "locWdth").text
            c_name = item.find_element(By.CSS_SELECTOR, "span.comp-dtls-wrap a.comp-name").text
            experience = item.find_element(By.CLASS_NAME,"expwdth").text
            link = item.find_element(By.CLASS_NAME, "title").get_attribute("href")

            job_title.append(title)
            job_location.append(location)
            company_name.append(c_name)
            experience_required.append(experience)
            urls.append(link)
        
        logger.debug(f"Scraped {len(job_title)} jobs")

        df = pd.DataFrame({
            "Job Title": job_title,
            "Company Name": company_name,
            "Job Location": job_location,
            "Experience Required": experience_required,
            "URL Link": urls
        })
        logger.info("DataFrame created successfully")
        return df

if __name__ == "__main__":
    
    logger.info("Script started")
    scrap = Naukri()
    scrap.open_site()
    scrap.job("Python Developer", "2 years", "Pune,Banglore")
    scrap.select_freshness("Last 30 days")
    result = scrap.job_scrap()
    print(result)
    result.to_excel("Daily Job.xlsx", index=False)
    logger.info("Script finished")
    logger.info("----------------------------------------")