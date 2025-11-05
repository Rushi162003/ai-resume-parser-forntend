"use client"

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormLabel, FormMessage } from '@/components/ui/form';
import { FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import SelectWithSearch from '@/components/ui/selectWithSearch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import React from 'react';
import { useForm } from 'react-hook-form';

const JobPostingForm = () => {
    const form = useForm({
        defaultValues: {
            jobTitle: "",
            jobDescription: "",
            jobLocation: "",
            jobType: "",
            jobCategory: "",
            jobSalary: "",
            jobExperience: "",
            jobEducation: "",
            jobSkills: "",
            jobBenefits: "",
            jobRequirements: "",
            jobResponsibilities: "",
            jobQualifications: "",
            jobPreferences: "",
        },
    });

    const onSubmit = (data: any) => {
        console.log(data);
    };

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} >
                    <Tabs defaultValue="account">
                        <TabsList defaultValue="basicInformation" className='mb-4 w-full'>
                            <TabsTrigger value="basicInformation">Basic Information</TabsTrigger>
                            <TabsTrigger value="jobDetails">Job Details</TabsTrigger>
                            <TabsTrigger value="jobRequirements">Job Requirements</TabsTrigger>
                        </TabsList>
                        <TabsContent defaultValue="basicInformation" className="space-y-8" value="basicInformation">
                            <FormField
                                control={form.control}
                                name="jobTitle"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Title</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Software Engineer" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobDescription"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Description</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Textarea placeholder="Describe the role and responsibilities, and what make this job interesting" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobLocation"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Location</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <SelectWithSearch
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                placeholder="Search location..."
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Type</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Full-time, Part-time, Contract, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobCategory"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Category</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Software Engineer, Data Scientist, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </TabsContent>
                        <TabsContent className="space-y-8" value="jobDetails">
                            <FormField
                                control={form.control}
                                name="jobSalary"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Salary</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g 100000, 200000, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobExperience"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Experience</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g 1 year, 2 years, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobEducation"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Education</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Bachelor's, Master's, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobSkills"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Skills</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g React, Node.js, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobBenefits"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Benefits</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Health insurance, Dental insurance, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </TabsContent>
                        <TabsContent className="space-y-8" value="jobRequirements">
                            <FormField
                                control={form.control}
                                name="jobRequirements"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Requirements</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Health insurance, Dental insurance, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobResponsibilities"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Responsibilities</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Health insurance, Dental insurance, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobQualifications"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Qualifications</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Health insurance, Dental insurance, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="jobPreferences"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Preferences</FormLabel>
                                        <FormControl className='bg-[hsl(0,0%,85%)] border-1 border-gray-500 rounded-md'>
                                            <Input placeholder="e.g Health insurance, Dental insurance, etc." {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <div className='flex justify-end gap-2'>
                                <Button type="submit" className='w-[50%]'>Draft</Button>
                                <Button type="submit" className='w-[50%]'>Submit</Button>
                            </div>
                        </TabsContent>

                    </Tabs>
                </form>
            </Form>
        </div>
    );
};

export default JobPostingForm;