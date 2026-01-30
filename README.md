# Angular Role-Based Dashboard

This is a simple Angular application demonstrating **role-based dashboards** using **PrimeNG** and **Tailwind CSS**.  
It fetches data from different public APIs based on the selected role and displays it in a responsive table.

---

## **Roles**

The application supports the following roles:

| Role       | Description                              |
|-----------|------------------------------------------|
| Admin     | Accesses user data                        |
| User      | Accesses product data                     |
| Manager   | Accesses todo data                         |
| Instructor| Accesses posts data                        |

---

## **Public APIs Used**

| Role       | API Endpoint                                 |
|-----------|----------------------------------------------|
| Admin     | [https://dummyjson.com/users](https://dummyjson.com/users) |
| User      | [https://fakestoreapi.com/products](https://fakestoreapi.com/products) |
| Manager   | [https://dummyjson.com/todos](https://dummyjson.com/todos) |
| Instructor| [https://dummyjson.com/posts](https://dummyjson.com/posts) |

---

## **Project Features**

- Role selection page using **PrimeNG AutoComplete**.
- Route protection using **Angular Route Guard**.
- Dynamic UI rendering using **Signals and Directives** (no `*ngIf` for data fields).
- Fetching data from public APIs based on role.
- Responsive table view with alternate row colors.
- PrimeNG **Buttons** for Continue and Logout.
- Loading and error handling for API requests.

---

## **How to Run**

1. Clone the repository:

```bash
git clone <your-repo-link>
cd <repo-folder>
 To start => ng serve