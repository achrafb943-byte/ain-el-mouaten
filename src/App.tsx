import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { CivicProvider } from '@/components/CivicProvider';
import CivicLayout from '@/components/CivicLayout';
import Index from '@/pages/Index';
import { NewReport, ReportDetails, MyReports } from '@/pages/ReportPages';
import { Login, Profile, Notifications } from '@/pages/AccountPages';
import Community from '@/pages/Community';
import Support from '@/pages/Support';
import Municipality from '@/pages/Municipality';
import NotFound from '@/pages/NotFound';

export default function App(){return <TooltipProvider><CivicProvider><Toaster richColors position="top-center"/><BrowserRouter><Routes><Route element={<CivicLayout/>}><Route path="/" element={<Index/>}/><Route path="/report" element={<NewReport/>}/><Route path="/reports/:id" element={<ReportDetails/>}/><Route path="/my-reports" element={<MyReports/>}/><Route path="/notifications" element={<Notifications/>}/><Route path="/community" element={<Community/>}/><Route path="/support" element={<Support/>}/><Route path="/profile" element={<Profile/>}/><Route path="/login" element={<Login/>}/><Route path="/municipality" element={<Municipality/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter></CivicProvider></TooltipProvider>;}
