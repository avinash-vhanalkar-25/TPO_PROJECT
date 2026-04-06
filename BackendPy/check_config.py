from app.services.crud_service import DBService
print("Education:", DBService().get_model_schema("education", "getmodels"))
print("Category:", DBService().get_model_schema("enrollment_category", "getmodels"))
print("Users:", DBService().get_model_schema("users", "getmodels"))
