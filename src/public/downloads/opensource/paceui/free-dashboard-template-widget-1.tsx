import { useState } from "react";

import { Check, Copy, Gift, Share, Users, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export const Widget1 = () => {
    const [isReferDialogOpen, setIsReferDialogOpen] = useState(false);

    return (
        <Dialog open={isReferDialogOpen} onOpenChange={setIsReferDialogOpen}>
            <DialogTrigger
                render={
                    <Button variant="ghost" size="icon-sm" aria-label="Refer a Friend">
                        <Gift className="size-4.5" />
                    </Button>
                }
            />
            <DialogContent className="max-w-[calc(100%-2.5rem)] max-h-[calc(100dvh-3rem)] overflow-y-auto gap-4 p-4 sm:max-w-md sm:gap-5 sm:p-6">
                <DialogHeader className="flex flex-col items-center gap-2 text-center sm:gap-2.5">
                    <div className="bg-muted flex size-11 items-center justify-center rounded-full">
                        <Gift className="text-primary size-5.5" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <DialogTitle className="text-lg font-medium sm:text-xl">Refer a Friend & Get Rewarded</DialogTitle>
                        <DialogDescription className="text-xs sm:text-sm">
                            Share the love and both of you will receive 2 months of free premium access
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <div className="flex flex-col gap-4 sm:gap-4.5">
                    <div className="flex flex-col gap-2.5">
                        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Why refer?</h4>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-start gap-2.5">
                                <div className="bg-muted mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md">
                                    <Zap className="text-primary size-3.5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium leading-none">2 Months Free Premium</p>
                                    <p className="text-muted-foreground mt-1 text-xs">
                                        Get instant access to all premium features
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <div className="bg-muted mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md">
                                    <Users className="text-primary size-3.5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium leading-none">Help Your Friends</p>
                                    <p className="text-muted-foreground mt-1 text-xs">
                                        They get 2 months free too when they sign up
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <div className="bg-muted mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md">
                                    <Check className="text-primary size-3.5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium leading-none">Unlimited Referrals</p>
                                    <p className="text-muted-foreground mt-1 text-xs">
                                        No limit on how many friends you can refer
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">How it works</h4>
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2.5">
                                <div className="bg-muted flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-medium">
                                    1
                                </div>
                                <p className="text-xs sm:text-sm">Copy your unique referral link below</p>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <div className="bg-muted flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-medium">
                                    2
                                </div>
                                <p className="text-xs sm:text-sm">Share it with friends via email or social media</p>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <div className="bg-muted flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-medium">
                                    3
                                </div>
                                <p className="text-xs sm:text-sm">Both get 2 months free when they sign up!</p>
                            </div>
                        </div>
                    </div>

                    <Card className="bg-muted/50 flex flex-col gap-1.5 p-3">
                        <label className="text-xs font-medium">Your Referral Link</label>
                        <div className="flex gap-2">
                            <Input
                                readOnly
                                value="https://app.example.com/ref/ABC123XYZ"
                                className="bg-background h-8 text-xs shadow-none"
                            />
                            <Button variant="outline" size="icon-sm" className="shrink-0 shadow-none" aria-label="Copy referral link">
                                <Copy className="size-3.5" />
                            </Button>
                        </div>
                    </Card>

                    <div className="flex gap-2">
                        <Button size="sm" className="flex-1 gap-1.5 shadow-none" onClick={() => setIsReferDialogOpen(false)}>
                            <Share className="size-3.5" />
                            Share Link
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 shadow-none" onClick={() => setIsReferDialogOpen(false)}>
                            Close
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
