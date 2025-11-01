"use client"

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormLabel, FormMessage } from '@/components/ui/form';
import { FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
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
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="jobTitle"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Job Title</FormLabel>
                                <FormControl className='bg-[hsl(0,0%,80%)] border-1 border-gray-500 rounded-md'>
                                    <Input placeholder="shadcn" {...field} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </div>
    )
}

export default JobPostingForm;