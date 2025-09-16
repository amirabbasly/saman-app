"use client";
import * as React from "react";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import HomeIcon from "@mui/icons-material/Home";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CategoryIcon from "@mui/icons-material/Category";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useRouter, usePathname } from "next/navigation";

export default function NavigationBar() {
  const [value, setValue] = React.useState(0);
  const router = useRouter();
  const pathname = usePathname();

  // مسیر فعال رو مشخص کن
  React.useEffect(() => {
    if (pathname.includes("/dashboard/home")) setValue(0);
    else if (pathname.includes("/dashboard/categories")) setValue(1);
    else if (pathname.includes("/dashboard/cart")) setValue(2);
    else if (pathname.includes("/dashboard/profile")) setValue(3);
  }, [pathname]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    switch (newValue) {
      case 0:
        router.push("/dashboard/home");
        break;
      case 1:
        router.push("/dashboard/categories");
        break;
      case 2:
        router.push("/dashboard/cart");
        break;
      case 3:
        router.push("/dashboard/profile");
        break;
      default:
        break;
    }
  };

  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}
      elevation={3}
    >
      <BottomNavigation
        value={value}
        onChange={handleChange}
        showLabels
        sx={{
          "& .MuiBottomNavigationAction-label": {
            fontFamily: "Vazirmatn, Vazir, sans-serif", // 🔥 فونت درست اینجاست
            fontWeight: "bold",
            fontSize: "0.8rem",
          },
        }}
      >
        <BottomNavigationAction
          label="خانه"
          icon={value === 0 ? <HomeIcon /> : <HomeOutlinedIcon />}
        />
        <BottomNavigationAction
          label="دسته‌بندی"
          icon={value === 1 ? <CategoryIcon /> : <CategoryOutlinedIcon />}
        />
        <BottomNavigationAction
          label="سبد خرید"
          icon={
            value === 2 ? <ShoppingCartIcon /> : <ShoppingCartOutlinedIcon />
          }
        />
        <BottomNavigationAction
          label="کاربری"
          icon={
            value === 3 ? <AccountCircleIcon /> : <AccountCircleOutlinedIcon />
          }
        />
      </BottomNavigation>
    </Paper>
  );
}
