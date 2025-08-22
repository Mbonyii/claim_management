import { createRouter, createWebHistory } from "vue-router";
import { ref } from "vue";

import AdminLayout from "../layout/Admin/AdminLayout.vue";
import Insurance_Layout from "../layout/Insurance_company/Insurance_Layout.vue";
import LossAccessorLayout from "../layout/LossAccessor/LossAccessorLayout.vue";
import LandingLayout from "../layout/Landing/LandingLayout.vue";
import EmployeeLayout from "../layout/Employee/EmployeeLayout.vue";
import ProtectedEmployee from "../layout/Employee/ProtectedEmployee.vue";
import BuyerLayout from "../layout/Buyer/BuyerLayout.vue";
import ProtectedBuyer from "../layout/Buyer/ProtectedBuyer.vue";
// Lazy-load layouts and pages

const ProtectedLayout = () => import("../layout/Admin/ProtectedLayout.vue");

// Lazy-load layouts and pages
const Insurance_Auth = () =>
  import("../layout/Insurance_company/Insurance_Auth.vue");
const Protected_insurance = () =>
  import("../layout/Insurance_company/Protected_Insurance.vue");

const LossAccessor_Auth = () =>
  import("../layout/LossAccessor/LossAccessorAuthLayout.vue");
const Protected_LossAccessor = () =>
  import("../layout/LossAccessor/ProtectedAccessor.vue");
const PageNotFound = () => import("@/views/errorpage/404.vue");

const EmployeeAuth = () => import("../layout/Employee/EmployeeAuthLayout.vue");
const BuyerAuth = () => import("../layout/Buyer/BuyerAuthLayout.vue");

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL || "/"),
  routes: [
    // Home
    {
      path: "/",
      component: AdminLayout,
      children: [
        {
          path: "",
          name: "Home",
          component: () => import("@/views/Home/Home.vue"),
        },

        {
          path: "open-to-bid",
          name: "openToBif",
          component: () => import("@/views/Home/OpenToBidItems.vue"),
        },
        {
          path: "open-to-bid/details/:id",
          name: "openToBidDetails",
          component: () => import("@/views/Home/OpenToBidItemDetails.vue"),
          props: true,
        },
      ],
    },

    // Admin
    {
      path: "/admin",
      component: AdminLayout,
      children: [
        {
          path: "",
          name: "login",
          component: () => import("@/views/Admin/auth/Login.vue"),
        },
        // {
        //     path: "register",
        //     name: "register",
        //     component: () =>
        //         import ("@/views/Admin/auth/Register.vue"),
        // },
      ],
    },

    {
      path: "/dashboard",
      component: ProtectedLayout,
      children: [
        {
          path: "",
          name: "dashboardsummary",
          component: () => import("@/views/Admin/summary/SummaryPage.vue"),
        },
        {
          path: "review-module",
          name: "review-module",
          component: () => import("@/views/Admin/permission/View_module.vue"),
        },
        {
          path: "review-company",
          name: "review-company",
          component: () => import("@/views/Admin/permission/View_company.vue"),
        },
        {
          path: "review-company/:id",
          name: "review-company_detail",
          component: () =>
            import("@/views/Admin/permission/View_company_detail.vue"),
          props: true,
        },

        {
          path: "all-accessor",
          name: "all-accessor",
          component: () =>
            import("@/views/Admin/permission/Review_Accessor.vue"),
        },

        {
          path: "all-employee",
          name: "all-employee",
          component: () =>
            import("@/views/Admin/permission/Review_Employee.vue"),
        },

        {
          path: "all-buyers",
          name: "all-buyers",
          component: () => import("@/views/Admin/permission/Review_Buyers.vue"),
        },
        {
          path: "all-salvages",
          name: "review-All-Salvages",
          component: () => import("@/views/Admin/Review_salvage.vue"),
        },
        {
          path: "all-salvages/bids/:id",
          name: "review-bids",
          component: () => import("@/views/Admin/SalvageBids.vue"),
        },
        {
          path: "all-bids/",
          name: "all-bids",
          component: () => import("@/views/Admin/AllSalvages.vue"),
        },
      ],
    },

    // insurance_company routes
    {
      path: "/insurance_company",
      component: Insurance_Layout,
      children: [
        {
          path: "",
          component: Insurance_Auth,

          children: [
            {
              name: "insurancelogin",
              path: "",
              component: () =>
                import("@/views/insurance_company/auth/Login.vue"),
            },
          ],
        },
        {
          path: "dashboard/",
          component: Protected_insurance,
          children: [
            {
              path: "",
              name: "summary",
              component: () =>
                import("@/views/insurance_company/summary/SummaryPage.vue"),
            },
            {
              path: "review-accessor",
              name: "review-accessor",
              component: () =>
                import(
                  "@/views/insurance_company/loss_accessor/Review_Accessor.vue"
                ),
            },
            {
              path: "review-employee",
              name: "review-employee",
              component: () =>
                import(
                  "@/views/insurance_company/Employee/Review_employee.vue"
                ),
            },
            {
              path: "claim-management",
              name: "review-quotations",
              component: () =>
                import(
                  "@/views/insurance_company/Quotations/Review_quotation.vue"
                ),
            },
            {
              path: "quotations/:id",
              name: "review-quotation_detail",
              component: () =>
                import(
                  "@/views/insurance_company/Quotations/View_Quotation_detail.vue"
                ),
            },
            {
              path: "quotations/report/:id",
              name: "review-Company-report",
              component: () =>
                import(
                  "@/views/insurance_company/Quotations/Quotation_report.vue"
                ),
            },
            {
              path: "salvage/all",
              name: "review-Company-salvages",
              component: () =>
                import("@/views/insurance_company/Review_salvage.vue"),
            },
            {
              path: "/insurance_company/dashboard/salvage/bids/:id",
              name: "review-Company-bids",
              component: () =>
                import("@/views/insurance_company/SalvageBids.vue"),
            },
            {
              path: "/insurance_company/dashboard/salvages/purchases",
              name: "review-Company-purchases",
              component: () =>
                import("@/views/insurance_company/Purchases.vue"),
            },
          ],
        },
      ],
    },

    // LossAccessor routes
    {
      path: "/LossAccessor",
      component: LossAccessorLayout,
      children: [
        {
          path: "",
          component: LossAccessor_Auth,
          children: [
            {
              name: "LossAccessorLogin",
              path: "",
              component: () => import("@/views/LossAccessor/auth/Login.vue"),
            },
          ],
        },
        {
          path: "dashboard",
          component: Protected_LossAccessor,
          children: [
            {
              path: "",
              name: "lossAccessorsummary",
              component: () =>
                import("@/views/LossAccessor/summary/SummaryPage.vue"),
            },
            {
              path: "quotations",
              name: "review-accessor-quotations",
              component: () =>
                import("@/views/LossAccessor/Quotations/Review_quotation.vue"),
            },
            {
              path: "quotations/:id",
              name: "review-Accessor-quotation_detail",
              component: () =>
                import(
                  "@/views/LossAccessor/Quotations/View_Quotation_detail.vue"
                ),
            },
            {
              path: "quotations/report/:id",
              name: "review-Accessor-report",
              component: () =>
                import("@/views/LossAccessor/Quotations/Quotation_report.vue"),
            },
          ],
        },
      ],
    },

    // Employee

    {
      path: "/employee",
      component: EmployeeLayout,
      children: [
        {
          path: "",
          component: EmployeeAuth,
          children: [
            {
              name: "EmployeeLogin",
              path: "",
              component: () => import("@/views/Employee/Login.vue"),
            },
          ],
        },
        {
          path: "dashboard",
          component: ProtectedEmployee,
          children: [
            {
              path: "",
              name: "EmployeeSummary",
              component: () => import("@/views/Employee/SummaryPage.vue"),
            },
          ],
        },
        {
          path: "dashboard/review-salvages",
          component: ProtectedEmployee,
          children: [
            {
              path: "",
              name: "EmployeeReviewSalvages",
              component: () => import("@/views/Salvage/Review_salvage.vue"),
            },
          ],
        },

        {
          path: "/dashboard/salvage/bids/:id",
          component: ProtectedEmployee,
          children: [
            {
              path: "",
              name: "EmployeeItemBids",
              component: () => import("@/views/Salvage/SalvageBids.vue"),
            },
          ],
        },
      ],
    },

    // Buyer

    {
      path: "/buyer",
      component: BuyerLayout,
      children: [
        {
          path: "",
          component: BuyerAuth,
          children: [
            {
              name: "BuyerLogin",
              path: "",
              component: () => import("@/views/Buyer/BuyerLogin.vue"),
            },
          ],
        },
        {
          path: "register",
          component: BuyerAuth,
          children: [
            {
              name: "BuyerRegister",
              path: "",
              component: () => import("@/views/Buyer/BuyerRegister.vue"),
            },
          ],
        },
        {
          path: "verify-email",
          component: BuyerAuth,
          children: [
            {
              name: "BuyerVerifyEmail",
              path: "",
              component: () => import("@/views/Buyer/BuyerVerifyEmail.vue"),
            },
          ],
        },
        {
          path: "dashboard",
          component: ProtectedBuyer,
          children: [
            {
              path: "",
              name: "BuyerSummary",
              component: () => import("@/views/Buyer/SummaryPage.vue"),
            },
          ],
        },

        {
          path: "dashboard/bids",
          component: ProtectedBuyer,
          children: [
            {
              path: "",
              name: "BuyerBids",
              component: () => import("@/views/Buyer/Bids.vue"),
            },
          ],
        },

        {
          path: "dashboard/purchases",
          component: ProtectedBuyer,
          children: [
            {
              path: "",
              name: "BuyerPurchases",
              component: () => import("@/views/Buyer/Purchases.vue"),
            },
          ],
        },
      ],
    },

    // Catch-all route for 404
    { path: "/:catchAll(.*)", component: PageNotFound },
  ],
});

export default router;
