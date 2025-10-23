"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFetch from "@/hooks/use-fetch";
import { onboardingSchema } from "@/app/lib/schema";
import { updateUser } from "@/actions/user";

const OnboardingForm = ({ industries }) => {
  const router = useRouter();
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  const {
    loading: updateLoading,
    fn: updateUserFn,
    data: updateResult,
  } = useFetch(updateUser);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(onboardingSchema),
  });

  const onSubmit = async (values) => {
    try {
      const formattedIndustry = `${values.industry}-${values.subIndustry
        .toLowerCase()
        .replace(/ /g, "-")}`;
         console.log("Submitting onboarding data:", {
      ...values,
      industry: formattedIndustry,
    });
     await updateUserFn({
      ...values,
      industry: formattedIndustry,
    });


    } catch (error) {
      console.error("Onboarding error:", error);
    }
  };

  useEffect(() => {
   if (updateResult?.success && !updateLoading) {
  toast.success("Profile completed successfully!");
  // Give backend a moment to commit changes
  setTimeout(() => {
    router.push("/dashboard");
  }, 300);
}
  }, [updateResult, updateLoading]);

  const watchIndustry = watch("industry");

  return (
  <div className="flex min-h-screen items-center justify-center bg-black text-gray-100 p-4">
    <Card className="w-full max-w-lg bg-neutral-900 border border-neutral-800 shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Complete Your Profile
        </CardTitle>
        <CardDescription className="text-gray-400">
          Select your industry to get personalized career insights and recommendations.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Industry */}
          <div className="space-y-2">
            <Label htmlFor="industry" className="text-gray-300">Industry</Label>
            <Select
              onValueChange={(value) => {
                setValue("industry", value);
                setSelectedIndustry(industries.find((ind) => ind.id === value));
                setValue("subIndustry", "");
              }}
            >
              <SelectTrigger id="industry" className="bg-neutral-800 border-neutral-700 text-gray-100">
                <SelectValue placeholder="Select an industry" />
              </SelectTrigger>
              <SelectContent className="bg-neutral-900 border border-neutral-700 text-gray-100">
                <SelectGroup>
                  <SelectLabel>Industries</SelectLabel>
                  {industries.map((ind) => (
                    <SelectItem key={ind.id} value={ind.id}>
                      {ind.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.industry && (
              <p className="text-sm text-red-500">{errors.industry.message}</p>
            )}
          </div>

          {/* Specialization */}
          {watchIndustry && (
            <div className="space-y-2">
              <Label htmlFor="subIndustry" className="text-gray-300">Specialization</Label>
              <Select onValueChange={(value) => setValue("subIndustry", value)}>
                <SelectTrigger id="subIndustry" className="bg-neutral-800 border-neutral-700 text-gray-100">
                  <SelectValue placeholder="Select your specialization" />
                </SelectTrigger>
                <SelectContent className="bg-neutral-900 border border-neutral-700 text-gray-100">
                  <SelectGroup>
                    <SelectLabel>Specializations</SelectLabel>
                    {selectedIndustry?.subIndustries.map((sub) => (
                      <SelectItem key={sub} value={sub}>
                        {sub}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.subIndustry && (
                <p className="text-sm text-red-500">{errors.subIndustry.message}</p>
              )}
            </div>
          )}

          {/* Experience */}
          <div className="space-y-2">
            <Label htmlFor="experience" className="text-gray-300">Years of Experience</Label>
            <Input
              id="experience"
              type="number"
              min="0"
              max="50"
              placeholder="Enter years of experience"
              className="bg-neutral-800 border-neutral-700 text-gray-100 placeholder-gray-500"
              {...register("experience")}
            />
            {errors.experience && (
              <p className="text-sm text-red-500">{errors.experience.message}</p>
            )}
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills" className="text-gray-300">Skills</Label>
            <Input
              id="skills"
              placeholder="e.g., Python, JavaScript, Project Management"
              className="bg-neutral-800 border-neutral-700 text-gray-100 placeholder-gray-500"
              {...register("skills")}
            />
            <p className="text-sm text-gray-500">Separate multiple skills with commas</p>
            {errors.skills && (
              <p className="text-sm text-red-500">{errors.skills.message}</p>
            )}
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio" className="text-gray-300">Professional Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell us about your professional background..."
              className="bg-neutral-800 border-neutral-700 text-gray-100 placeholder-gray-500 h-32"
              {...register("bio")}
            />
            {errors.bio && (
              <p className="text-sm text-red-500">{errors.bio.message}</p>
            )}
          </div>

          {/* Stylish Submit Button */}
          <Button
            type="submit"
            disabled={updateLoading}
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-semibold rounded-lg shadow-lg hover:from-purple-600 hover:via-pink-600 hover:to-red-600 transition-all duration-300 ease-in-out"
          >
            {updateLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Complete Profile"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  </div>
);

};

export default OnboardingForm;