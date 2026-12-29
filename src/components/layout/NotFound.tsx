import { Card } from "@heroui/react/card";
import { Typography } from "@heroui/react/typography";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { IconLogo } from "../../assets/png";
import {
  applicationNotFoundAction,
  applicationNotFoundCode,
  applicationNotFoundDescription,
  applicationNotFoundTitle,
} from "../../constants/appConstant";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12 font-quicksand text-slate-300 bg-black bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.30),transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(220,38,38,0.20),transparent_50%)]">
      <Card className="w-full max-w-lg border border-slate-800 bg-black/80 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-md">
        <div className="flex flex-col items-center gap-5">
          <img
            src={IconLogo}
            width={56}
            height={56}
            alt="Logo"
            className="rounded-full border border-slate-700 object-cover"
          />

          <div className="space-y-2">
            <Typography
              type="body-sm"
              className="inline-block font-bold tracking-widest text-amber-400"
            >
              {applicationNotFoundCode}
            </Typography>
            <Typography
              type="h1"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              {applicationNotFoundTitle}
            </Typography>
            <Typography className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {applicationNotFoundDescription}
            </Typography>
          </div>

          <code className="max-w-full truncate rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-400">
            {pathname}
          </code>

          <Link
            to="/"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-800/40 px-5 py-2.5 text-sm font-semibold text-amber-200 transition-all duration-300 hover:bg-amber-800/60"
          >
            <ArrowLeft size={16} />
            <span>{applicationNotFoundAction}</span>
          </Link>
        </div>
      </Card>
    </main>
  );
}
