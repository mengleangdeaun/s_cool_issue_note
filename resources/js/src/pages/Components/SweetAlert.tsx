import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CodeHighlight from '../../components/Highlight';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { setPageTitle } from '../../store/themeConfigSlice';

const SweetAlert = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Sonner Toasts'));
    });
    const [codeArr, setCodeArr] = useState<string[]>([]);

    const toggleCode = (name: string) => {
        if (codeArr.includes(name)) {
            setCodeArr((value) => value.filter((d) => d !== name));
        } else {
            setCodeArr([...codeArr, name]);
        }
    };

    const showAlert = async (type: number) => {
        if (type === 1) {
            toast('Basic message', {
                description: 'Saved successfully',
            });
        } else if (type === 2) {
            toast.success('Good job!', {
                description: 'You clicked the button!',
            });
        } else if (type === 3) {
            // Promise toast
            const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));
            toast.promise(promise, {
                loading: 'Loading...',
                success: (data: any) => {
                    return `${data.name} toast has been added`;
                },
                error: 'Error',
            });
        } else if (type === 4) {
            toast.message('The Internet?', {
                description: 'That thing is still around?',
            });
        } else if (type === 5) {
            // Custom style/action
            toast('Event has been created', {
                description: 'Sunday, December 03, 2023 at 9:00 AM',
                action: {
                    label: 'Undo',
                    onClick: () => console.log('Undo'),
                },
            });
        } else if (type === 6) {
            // Custom colors via classNames (assuming app supports it, relying on default sonner simpler)
            toast.success('Event has been created', {
                className: 'bg-green-500 text-white border-green-600',
                descriptionClassName: 'text-green-100',
            });
        } else if (type === 7) {
            // Auto close is default, but we can set duration
            toast('I will close in 5 seconds', {
                duration: 5000,
            });
        } else if (type === 8) {
            // Custom icon/image
            toast('Review request', {
                description: 'Someone requested a review',
                icon: <img src="/assets/images/custom-swal.svg" alt="icon" className="w-8 h-8 rounded-full" />,
            });
        } else if (type === 9) {
            // JSX Description
            toast('Rich Content', {
                description: (
                    <div className="font-semibold text-slate-500">
                        You can use <b>bold text</b>, <a href="#" className="underline text-blue-500">links</a> and other HTML tags
                    </div>
                ),
            });
        } else if (type === 10) {
            // Warning/Confirmation
            toast('Are you sure?', {
                description: "You won't be able to revert this!",
                action: {
                    label: 'Delete',
                    onClick: () => toast.success('Deleted!', { description: 'Your file has been deleted.' }),
                },
                cancel: {
                    label: 'Cancel',
                    onClick: () => toast('Cancelled'),
                },
            });
        } else if (type === 11) {
            toast('Are you sure?', {
                description: "You won't be able to revert this!",
                action: {
                    label: 'Yes, delete it!',
                    onClick: () => toast.success('Deleted!', { description: 'Your file has been deleted.' }),
                },
                cancel: {
                    label: 'No, cancel!',
                    onClick: () => toast.error('Cancelled', { description: 'Your imaginary file is safe :)' }),
                },
            });
        } else if (type === 12) {
            // Custom styling
            toast('Custom Toast', {
                className: '!bg-purple-100 !text-purple-600 border-purple-200',
                description: 'This is a custom styled toast',
            });
        } else if (type === 13) {
            toast.error('Oops...', {
                description: 'Something went wrong!',
                action: {
                    label: 'Help',
                    onClick: () => window.open('https://stackoverflow.com', '_blank'),
                }
            });
        } else if (type === 14) {
            // RTL - Sonner handles this if dir="rtl" is set on document, or manually
            toast('هل تريد الاستمرار؟', {
                description: 'نعم / لا',
                action: {
                    label: 'نعم',
                    onClick: () => console.log('Yes'),
                },
                cancel: {
                    label: 'لا',
                    onClick: () => console.log('No'),
                }
            });
        } else if (type === 15) {
            // Position
            toast.success('Signed in successfully', {
                position: 'top-right', // Sonner toast options can override position if supported by the version or just rely on global config
            });
        }
    };

    return (
        <div>
            <ul className="flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link to="/components/sweetalert" className="text-primary hover:underline">
                        Components
                    </Link>
                </li>
                <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
                    <span>Sonner Toasts</span>
                </li>
            </ul>
            <div className="sweet-alerts space-y-8 pt-5">
                <div className="panel flex items-center overflow-x-auto whitespace-nowrap p-3 text-primary">
                    <div className="rounded-full bg-primary p-1.5 text-white ring-2 ring-primary/30 ltr:mr-3 rtl:ml-3">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M19.0001 9.7041V9C19.0001 5.13401 15.8661 2 12.0001 2C8.13407 2 5.00006 5.13401 5.00006 9V9.7041C5.00006 10.5491 4.74995 11.3752 4.28123 12.0783L3.13263 13.8012C2.08349 15.3749 2.88442 17.5139 4.70913 18.0116C9.48258 19.3134 14.5175 19.3134 19.291 18.0116C21.1157 17.5139 21.9166 15.3749 20.8675 13.8012L19.7189 12.0783C19.2502 11.3752 19.0001 10.5491 19.0001 9.7041Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                            <path opacity="0.5" d="M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span className="ltr:mr-3 rtl:ml-3">Documentation: </span>
                    <a href="https://sonner.emilkowal.ski/" target="_blank" className="block hover:underline" rel="noreferrer">
                        https://sonner.emilkowal.ski/
                    </a>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* basic */}
                    <div className="panel">
                        <div className="mb-5 flex items-center justify-between">
                            <h5 className="text-lg font-semibold dark:text-white-light">Basic message</h5>
                            <button type="button" className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600" onClick={() => toggleCode('code1')}>
                                <span className="flex items-center">
                                    Code
                                </span>
                            </button>
                        </div>
                        <div className="mb-5">
                            <div className="flex items-center justify-center">
                                <button type="button" className="btn btn-primary" onClick={() => showAlert(1)}>
                                    Basic message
                                </button>
                            </div>
                        </div>
                        {codeArr.includes('code1') && (
                            <CodeHighlight>
                                <pre className="language-typescript">
                                    {`import { toast } from 'sonner';

const showAlert = async (type: number) => {
    if (type === 1) {
        toast('Basic message', {
            description: 'Saved successfully',
        });
    }
}
`}
                                </pre>
                            </CodeHighlight>
                        )}
                    </div>

                    {/* Success */}
                    <div className="panel">
                        <div className="mb-5 flex items-center justify-between">
                            <h5 className="text-lg font-semibold dark:text-white-light">Success message</h5>
                            <button type="button" className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600" onClick={() => toggleCode('code2')}>
                                <span className="flex items-center">
                                    Code
                                </span>
                            </button>
                        </div>
                        <div className="mb-5">
                            <div className="flex items-center justify-center">
                                <button type="button" className="btn btn-secondary" onClick={() => showAlert(2)}>
                                    Success message
                                </button>
                            </div>
                        </div>
                        {codeArr.includes('code2') && (
                            <CodeHighlight>
                                <pre className="language-typescript">
                                    {`import { toast } from 'sonner';

const showAlert = async (type: number) => {
    if (type === 2) {
        toast.success('Good job!', {
            description: 'You clicked the button!',
        });
    }
}
`}
                                </pre>
                            </CodeHighlight>
                        )}
                    </div>

                    {/* Promise */}
                    <div className="panel">
                        <div className="mb-5 flex items-center justify-between">
                            <h5 className="text-lg font-semibold dark:text-white-light">Promise</h5>
                            <button type="button" className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600" onClick={() => toggleCode('code3')}>
                                <span className="flex items-center">
                                    Code
                                </span>
                            </button>
                        </div>
                        <div className="mb-5">
                            <div className="flex items-center justify-center">
                                <button type="button" className="btn btn-success" onClick={() => showAlert(3)}>
                                    Promise
                                </button>
                            </div>
                        </div>
                        {codeArr.includes('code3') && (
                            <CodeHighlight>
                                <pre className="language-typescript">
                                    {`import { toast } from 'sonner';

 const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));
 toast.promise(promise, {
    loading: 'Loading...',
    success: (data: any) => {
        return \`\${data.name} toast has been added\`;
    },
    error: 'Error',
 });
`}
                                </pre>
                            </CodeHighlight>
                        )}
                    </div>

                    {/* Message description */}
                    <div className="panel">
                        <div className="mb-5 flex items-center justify-between">
                            <h5 className="text-lg font-semibold dark:text-white-light">Message description</h5>
                            <button type="button" className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600" onClick={() => toggleCode('code4')}>
                                <span className="flex items-center">
                                    Code
                                </span>
                            </button>
                        </div>
                        <div className="mb-5">
                            <div className="flex items-center justify-center">
                                <button type="button" className="btn btn-danger" onClick={() => showAlert(4)}>
                                    Description
                                </button>
                            </div>
                        </div>
                        {codeArr.includes('code4') && (
                            <CodeHighlight>
                                <pre className="language-typescript">
                                    {`import { toast } from 'sonner';

toast.message('The Internet?', {
    description: 'That thing is still around?',
});
`}
                                </pre>
                            </CodeHighlight>
                        )}
                    </div>

                    {/* Action */}
                    <div className="panel">
                        <div className="mb-5 flex items-center justify-between">
                            <h5 className="text-lg font-semibold dark:text-white-light">With Action</h5>
                            <button type="button" className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600" onClick={() => toggleCode('code5')}>
                                <span className="flex items-center">
                                    Code
                                </span>
                            </button>
                        </div>
                        <div className="mb-5">
                            <div className="flex items-center justify-center">
                                <button type="button" className="btn btn-warning" onClick={() => showAlert(5)}>
                                    With Action
                                </button>
                            </div>
                        </div>
                        {codeArr.includes('code5') && (
                            <CodeHighlight>
                                <pre className="language-typescript">
                                    {`import { toast } from 'sonner';

toast('Event has been created', {
    description: 'Sunday, December 03, 2023 at 9:00 AM',
    action: {
        label: 'Undo',
        onClick: () => console.log('Undo'),
    },
});
`}
                                </pre>
                            </CodeHighlight>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SweetAlert;
