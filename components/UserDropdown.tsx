'use client';

import React, { useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {LogOut, Edit2} from "lucide-react";
import NavItems from "@/components/NavItems";
import {signOut, updateUserName} from "@/lib/actions/auth.actions";
import {toast} from "sonner";
import {Input} from "@/components/ui/input";

const UserDropdown = ({ user, initialStocks }: {user: User, initialStocks: StockWithWatchlistStatus[]}) => {
    const router = useRouter();
    const [isRenameOpen, setIsRenameOpen] = useState(false);
    const [newName, setNewName] = useState(user.name);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        router.push("/sign-in");
    }

    const handleRename = async () => {
        if(!newName || newName.trim() === '') {
            toast.error('Name cannot be empty');
            return;
        }
        setIsUpdating(true);
        const result = await updateUserName(newName.trim());
        if(result.success) {
            toast.success('Name updated successfully');
            setIsRenameOpen(false);
            router.refresh();
        } else {
            toast.error('Failed to update name', { description: result.error });
        }
        setIsUpdating(false);
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-3 text-gray-4 hover:text-emerald-500">
                        <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-emerald-500 text-emerald-900 text-sm font-bold">
                                {user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="hidden md:flex flex-col items-start">
                            <span className='text-base font-medium text-gray-400'>
                                {user.name}
                            </span>
                        </div>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="text-gray-400">
                    <DropdownMenuLabel>
                        <div className="flex relative items-center gap-3 py-2">
                            <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-emerald-500 text-emerald-900 text-sm font-bold">
                                    {user.name[0]}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <span className='text-base font-medium text-gray-400'>
                                    {user.name}
                                </span>
                                <span className="text-sm text-gray-500">{user.email}</span>
                            </div>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-gray-600"/>
                    <DropdownMenuItem onClick={() => setIsRenameOpen(true)} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-emerald-500 transition-colors cursor-pointer">
                        <Edit2 className="h-4 w-4 mr-2 hidden sm:block" />
                        Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-emerald-500 transition-colors cursor-pointer">
                        <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                        Logout
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>
                    <nav className="sm:hidden">
                        <NavItems initialStocks={initialStocks} />
                    </nav>
                </DropdownMenuContent>
            </DropdownMenu>

            <Dialog open={isRenameOpen} onOpenChange={setIsRenameOpen}>
                <DialogContent className="sm:max-w-[425px] bg-gray-800 border-gray-600 text-gray-200">
                    <DialogHeader>
                        <DialogTitle>Rename Profile</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-400">
                                New Name
                            </label>
                            <Input
                                id="name"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="col-span-3 bg-gray-900 border-gray-600 focus:border-emerald-500 text-gray-200"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setIsRenameOpen(false)} className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white">
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleRename} disabled={isUpdating} className="bg-emerald-500 text-gray-900 hover:bg-emerald-600">
                            {isUpdating ? 'Saving...' : 'Save changes'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
export default UserDropdown
